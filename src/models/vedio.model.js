import mongoose, {Schema} from "mongoose";
import monooseAggregatePagninate from "mongoose-paginate-v2"
const vedioSchema = new Schema(
    {
        vedioFile : {
            type : String,
            required : true
        },
        thumbnail : {
            type : string,
            required : true
        },
        title : {
            type : String,
            required : true
        },
        discrption : {
            type : string,
            required: true
        },
        duration : {
            type : number ,
            required : true
        },
        veiw : {
            type : number,
            default : 0 
        },
        isPublished : {
            type : Boolean,
            default : true
        },
        owner : {
            type : Schema.Types.ObjectId,
            ref : "User"
        }
        


}, 
{
    timestamps: true
}
)
vedioSchema.plugin (monooseAggregatePagninate)

export const Vedio = mongoose.model("Vedio", vedioSchema)