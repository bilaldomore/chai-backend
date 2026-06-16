import mongoose, {Schema, Types} from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const userSchema = new Schema(
    {
        username : {
            Type : String,
            required : true,
            unqiue : true,
            lowercase : true,
            trim : true,
            index : true
        },
        email :{
            type : String,
            required : true,
            unqiue : true,
            lowercase : true,
            trim : true
        },
        fullName : {
            type: String,
            required : true,
            index : true,
            trim : true
        },
        avatar : {
            type : String,
            required : true,
        },
        coverImage : {
            type : String,
        },
        watchHistory : [
            {
                type : Schema.Types.ObjectId,
                ref : "vedio"
        }
        ],
        password: {
            type : String, 
            required : [true , 'Passwprd is required']
        },
        refreshToken : {
            type : String,
        },
      },
      {
        timestamps : true,
      }

)

userSchema.pre("save", function (next) 
{
    if(!this .isModified("password")) return next();
    this.password = bcrypt.hash(this.password, 10),
    next()
}
)
userSchema.methods.isPasswordCorrect = async function (password){
   return await bcrypt.compare(password, this.passwordS)
}

userSchema.methods.genrateAccessToken = function (){
    jwt.sign ({
        _id : this._id,
        email: this.email,
        username: this.username,
        fullName: this.fullName

    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn : process.env.ACCESS_TOKEN_EXPIRY
    }
)
}
userSchema.methods.genrateRefreshToken = function (){
    jwt.sign({
        _id : this._id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY
    }
        
    )
}

export const User =  mongoose.model("User", userSchema)