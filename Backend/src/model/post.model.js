
const mongose = require('mongoose');


const postSchema = new mongose.Schema({
    
    image: {
        type: String,
        caption: String,
        required: true
    }
});

const postModel = mongose.model('post', postSchema);


module.exports = postModel;
