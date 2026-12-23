import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { appName, description, features, name, email, phone } = req.body || {};
  if (!appName || !description || !name || !email) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
    const { error } = await supabase.from('app_submissions').insert([{
      app_name: appName,
      description,
      features: features || '',
      contact_name: name,
      email,
      phone: phone || 'null',
      status: 'New',
    }]);
    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: "Your app idea has been submitted successfully! We'll review it and get back to you within 24 hours.",
    });
  } catch (error) {
    console.error('Submission failed:', error);
    return res.status(500).json({ success: false, message: 'Failed to save submission. Please try again.' });
  }
}
