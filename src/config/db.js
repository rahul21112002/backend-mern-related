import mongoose from 'mongoose';

const DBconnection = () => {
    mongoose.connect("mongodb://localhost:27017/ondesi")
    .then(() => console.log('DB connection established'))
    .catch(err => console.error('DB connection error:', err));
}

export default DBconnection