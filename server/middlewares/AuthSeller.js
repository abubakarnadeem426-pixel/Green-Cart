// import jwt from 'jsonwebtoken'

// const authSeller = async (req, res , next)=>{
//   console.log("COOKIES RECEIVED:", req.cookies);

//     const {sellerToken}= req.cookies;

//     if(!sellerToken){
//         return res.json({success:false , message:"Not Authorized"})
//     }

//      try {
//         const tokenDecode= jwt.verify(sellerToken, process.env.JWT_SECRET);
//         if(tokenDecode.email !==  process.env.SELLER_EMAIL ){
         
//         }else{
//             return res.json({success:false , message:"Not Authorized"})
//         }
//         next();
//       } catch (error) {
//         res.json({success:false , message:error.message})
//       }
//     }
 
// export default authSeller;  













import jwt from 'jsonwebtoken'

const authSeller = async (req, res, next) => {
    const { sellerToken } = req.cookies;

    if (!sellerToken) {
        return res.json({ success: false, message: "Not Authorized: No Token Found" });
    }

    try {
        const tokenDecode = jwt.verify(sellerToken, process.env.JWT_SECRET);

        // ✅ CRITICAL CHECK: Does the token email match your .env email?
        if (tokenDecode.email === process.env.SELLER_EMAIL) {
            next(); // 🔓 Open the door!
        } else {
            return res.json({ success: false, message: "Not Authorized: Email Mismatch" });
        }
        
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}

export default authSeller;
