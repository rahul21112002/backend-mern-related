// import request from 'supertest';
// import app from '../index.js'; // Import your Express app
// import mongoose from 'mongoose';
// // import userModel from '../models/userModel.js'; // Import your user model
// import { logger } from '../src/utils/logger.js'; // Custom logger module

// describe('POST /api/users/register', () => {
//     // beforeAll(async () => {
//     //     await mongoose.connect(process.env.MONGODB_URI, {
//     //         useNewUrlParser: true,
//     //         useUnifiedTopology: true,
//     //     });
//     // });

//     // afterAll(async () => {
//     //     await userModel.deleteMany({ email: /testuser/i }); // Clean up test users
//     //     await mongoose.disconnect();
//     // });

//     const validUser = {
//         name: 'Test User',
//         email: 'testuser@example.com',
//         mobile: '1234567890',
//         password: 'password123',
//         userType: 'vendor',
//         company: 'Test Company',
//         status: 'active',
//         address: '123 Test Street',
//         roles: 'admin',
//         adminID: 'admin123',
//         permissions: {
//             Reports: { view: 1, update: 0, delete: 0 },
//             Vendor: { view: 1, update: 1, delete: 0 },
//         },
//         metadata: {
//             title: 'Meta Title',
//             description: 'Some description',
//             keywords: ['test', 'user', 'keywords'],
//         },
//         otp: '123456',
//         createdAt: new Date().toISOString(),
//         updatedAt: new Date().toISOString(),
//     };

//     // it('✅ should register a user successfully', async () => {
//     //     const res = await request(app)
//     //         .post('/api/users/register')
//     //         .send(validUser);

//     //     try {
//     //         expect(res.statusCode).toBe(200);
//     //         expect(res.body).toHaveProperty('message', 'Registered Successfully. OTP sent to email.');
//     //         logger.success('[PASS] User registered successfully');
//     //     } catch (err) {
//     //         logger.error('[FAIL] Failed to register user');
//     //         console.log(res.body);
//     //         throw err;
//     //     }
//     // });

//     // it('❌ should return validation error for missing fields', async () => {
//     //     const res = await request(app)
//     //         .post('/api/users/register')
//     //         .send({}); // Empty object to trigger validation error

//     //     try {
//     //         expect(res.statusCode).toBe(400); // Assuming you validate missing fields in controller/middleware
//     //         expect(Array.isArray(res.body.errors)).toBe(true);
//     //         logger.success('[PASS] Validation error triggered for missing fields');
//     //     } catch (err) {
//     //         logger.error('[FAIL] Validation test failed');
//     //         console.log(res.body);
//     //         throw err;
//     //     }
//     // });

//     it('🔁 should return error for duplicate email', async () => {
//         const res = await request(app)
//             .post('/api/users/register')
//             .send(validUser); // Same email and mobile

//         try {
//             expect(res.status).toBe(409);
//             expect(res.body).toHaveProperty('message', 'Email and Mobile already exist');
//             logger.success('[PASS] Duplicate email and mobile handled correctly');
//         } catch (err) {
//             logger.error('[FAIL] Duplicate email test failed');
//             console.log(res.body);
//             throw err;
//         }
//     });

// });



// describe('POST /api/users/login', () => {
//     const validInActivenUser = {
//         email: 'testuser@example.com',        
//         password: 'password123',
//     };

//     const validActivenUserAndPwtNotMatch = {
//         email:  'priyanka.gunda218@gmail.com',
//         password: 'password123',
//     };
//     const validActivenUser = {
//         email:  'priyanka.gunda218@gmail.com',
//         password: '123456',
//     };

//     it('✅ should login a user is inactive', async () => {
//         const res = await request(app)
//             .post('/api/users/login')
//             .send(validInActivenUser)

//         try {
//             expect(res.statusCode).toBe(403);
//             expect(res.body).toHaveProperty('message', 'Your account is inactive. Please contact support.');
//             logger.success('[PASS] Your account is inactive. Please contact support.');
//         } catch (err) {
//             logger.error('[FAIL] Failed');
//             console.log(res.body);
//             throw err;
//         }
//     })

//     it('✅ should login user password not match', async () => {
//         const res = await request(app)
//             .post('/api/users/login')
//             .send(validActivenUserAndPwtNotMatch)

//         try {
//             expect(res.statusCode).toBe(401);
//             expect(res.body).toHaveProperty('message', 'Password Not Match');
//             logger.success('[PASS] Password Not Match.');
//         } catch (err) {
//             logger.error('[FAIL] Failed');
//             console.log(res.body);
//             throw err;
//         }
//     })

//     it('✅ should login user password match and active', async () => {
//         const res = await request(app)
//             .post('/api/users/login')
//             .send(validActivenUser)

//         try {
//             expect(res.statusCode).toBe(200);
//             expect(res.body).toHaveProperty('message', 'Login successful');
//             logger.success('[PASS] Password Matched and Active.');
//         } catch (err) {
//             logger.error('[FAIL] Failed');
//             console.log(res.body);
//             throw err;
//         }
//     })
// });