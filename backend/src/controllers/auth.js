const { Resend } = require('resend');
const { supabase } = require('../config/supabase');
const { validationResult } = require('express-validator');
const e = require('express');

const resend = new Resend(process.env.RESEND_API_KEY);

exports.register = async (req, res) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, email } = req.body;

        // Check if user already exists
        const { data: existingUser } = await supabase
            .from('users')
            .select()
            .eq('email', email)
            .single();

        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Generate verification token
        const verificationToken = Math.random().toString(36).substring(2);
        const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}&email=${email}`;

        // Create user in our users table with verification token
        const { data: insertData, error: dbError } = await supabase
            .from('users')
            .insert([
                {
                    name,
                    email,
                    role: 'Student',
                    is_verified: false,
                    verification_token: verificationToken,
                    created_at: new Date().toISOString()
                }
            ])
            .select();

        if (dbError) {
            console.error('Database insertion error:', dbError);
            // Check if user exists in auth but failed to insert in public schema
            const { data: checkUser } = await supabase
                .from('users')
                .select('id')
                .eq('email', email)
                .single();
                
            if (checkUser) {
                console.log('User exists in public.users but insert failed:', checkUser);
            }
            return res.status(400).json({ error: dbError.message });
        }
        
        console.log('User successfully inserted into public.users:', insertData);

        // Send verification email if RESEND_DOMAIN is configured
        if (process.env.RESEND_DOMAIN) {
            const { data: emailData, error: emailError } = await resend.emails.send({
                from: `noreply@${process.env.RESEND_DOMAIN}`,
                to: email,
                subject: 'Verify your email address',
                html: `
                    <h1>Welcome to English Learning App!</h1>
                    <p>Hi ${name},</p>
                    <p>Please click the link below to verify your email address and set up your password:</p>
                    <a href="${verificationLink}">Verify Email and Set Password</a>
                    <p>This link will expire in 24 hours.</p>
                `
            });

            if (emailError) {
                console.log('Email sending error:', emailError);
                // Don't return error, continue with registration
            }
        } else {
            // Log verification link for development
            console.log('Development mode - Verification link:', verificationLink);
        }

        res.status(201).json({
            message: 'Registration successful. Please check your email for verification.'
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

exports.login = async (req, res) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        // Find user by email
        const { data: user, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

        if (userError || !user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Check if user is verified
        if (!user.is_verified) {
            return res.status(401).json({ 
                error: 'Please verify your email before logging in',
                needsVerification: true 
            });
        }

        // Verify password
        const bcrypt = require('bcryptjs');
        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate JWT token
        const jwt = require('jsonwebtoken');
        const token = jwt.sign(
            { 
                userId: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Update last login
        await supabase
            .from('users')
            .update({ last_login: new Date().toISOString() })
            .eq('id', user.id);

        // Remove sensitive data before sending
        delete user.password;
        delete user.verification_token;

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                is_verified: user.is_verified
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.verifyEmail = async (req, res) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { token, password, confirmPassword, email } = req.body;

        // Validate password
        if (!password || password.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters long' });
        }

        // Check if password contains at least one uppercase, one lowercase, and one number
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ 
                error: 'Password must contain at least one uppercase letter, one lowercase letter, and one number' 
            });
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            return res.status(400).json({ error: 'Passwords do not match' });
        }

        // Find user with this verification token
        const { data: user, error: userError } = await supabase
            .from('users')
            .select('*')
            .eq('verification_token', token)
            .eq('is_verified', false)
            .eq('email', email)
            .single();

        if (userError || !user) {
            return res.status(400).json({ error: 'Invalid verification token or email' });
        }

        // Hash the password before storing
        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash(password, 10);

        // Update user with password and mark as verified
        const { error: updateError } = await supabase
            .from('users')
            .update({
                password: hashedPassword,
                is_verified: true,
                verification_token: null,
            })
            .eq('email', email);

        if (updateError) {
            console.error('Error verifying email:', updateError);
            return res.status(400).json({ error: 'Error verifying email' });
        }

        res.json({ message: 'Email verified successfully. You can now log in.' });
    } catch (error) {
        console.error('Verification error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
