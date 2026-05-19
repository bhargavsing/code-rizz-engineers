import axios from 'axios';

async function testSignup() {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      passwordConfirm: 'password123'
    });
    
    console.log('✅ Signup successful!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.log('❌ Signup failed!');
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data);
  }
}

testSignup();
