import {Schema, model} from 'mongoose';

const passwordDataSchema=new Schema({   
    userId:{
        type:Schema.Types.ObjectId,
        ref:"user",
        required:true
    },

    webSiteName:{        
        type:String,
        required:true
    },
    
    username:{        
        type:String
    },
    
    email:{        
        type:String
    },
    
    password:{
        type:String,
        required:true
    }
});

passwordDataSchema.pre('validate', function(next) {
    if(this.username || this.email){
        return next()
    }

    return next(new Error('Either username or email must be provided'))
});

export default model('passwordData', passwordDataSchema);
