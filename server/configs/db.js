// import mongoose from "mongoose";

// const connectDB = async ()=>{
//     try {
//         mongoose.connection.on('connected', ()=> console.log("Database Connected"));
//         await mongoose.connect(`${process.env.MONGODB_URI}/greencart`)
//     } catch (error) {
//         console.error(error.message)
//     }
// }


// export default connectDB;
import mongoose  from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log("Database Connected"));
        
        // Pass the dbName as an object property
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'greencart'
        });
        
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}


export default connectDB;