
const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file, callback) => {
        callback(null, './uploads')
    },
    filename: (req, file, callback) => {
        callback(null, `${Date.now()}-${file.originalname}`)
    }
})

const fileFilter = (req, file, callback) => {
    if (file.mimetype == 'application/pdf') {
        callback(null, true)
    } else {
        callback(null, false)
        return callback("please upload  only pdf")
    }
}
const multerConfig = multer({
    storage, fileFilter
})
module.exports = multerConfig