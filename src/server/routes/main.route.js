import express from 'express';
import eventRoute from './events.route.js';
import paymentRoute from './payment.route.js';
const router = express.Router();


// router.use('/auth');
// router.use('/user');
router.use('/events',eventRoute);
// router.use('/booking');
router.use('/payment', paymentRoute)


export default router;