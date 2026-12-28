import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export default function authentication(req, res, next) {
  try {
    const authHeader = req.headers["authorization"];
    const validAuth = authHeader && authHeader.split(" ")[1];

    if (validAuth === null) {
    return res.status(403).json({
        message: "Invalid input"
    });
}

    jwt.verify(validAuth,process.env.ACCESS_TOKEN_SECRET,(error,data)=>{
        if(error) {
            return res.status(403).json({ message:"Access not allowed" });
        }

        req.data=data;
        next();
    })
    
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}