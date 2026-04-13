import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-56349006/health", (c) => {
  return c.json({ status: "ok" });
});

// Signup endpoint
app.post("/make-server-56349006/signup", async (c) => {
  try {
    const { email, password, fullName, organization } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: 'Email and password are required' }, 400);
    }

    // Create user with Supabase Auth
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        full_name: fullName,
        organization: organization,
        role: 'admin' // Default role for new signups
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error('Signup error:', error);
      
      // Handle specific error cases with user-friendly messages
      if (error.message.includes('already been registered') || error.code === 'email_exists') {
        return c.json({ 
          error: 'This email is already registered. Please login or use a different email.' 
        }, 422);
      }
      
      if (error.message.includes('password')) {
        return c.json({ 
          error: 'Password does not meet requirements. Please use a stronger password.' 
        }, 400);
      }
      
      // Generic error message for other cases
      return c.json({ error: error.message || 'Failed to create account' }, 400);
    }

    return c.json({ 
      success: true,
      user: {
        id: data.user?.id,
        email: data.user?.email
      }
    });
  } catch (error: any) {
    console.error('Signup error:', error);
    return c.json({ error: error.message || 'Internal server error' }, 500);
  }
});

Deno.serve(app.fetch);