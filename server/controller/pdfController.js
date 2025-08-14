const pdf=require('../Model/noteSchema')

exports.uploadPdf = async (req, res) => {
    const { subjectName } = req.body;
    const pdfFile = req.file?.filename;

    if (!pdfFile) {
        return res.status(400).json( "No file uploaded" );
    }

    try {
        const newPdf = new pdf({ subjectName, pdfFile });
        await newPdf.save();
        res.status(201).json(  "PDF uploaded" );
    } catch (error) {
        res.status(406).json( "Upload failed");
    }
};


// getAllPdfs

const Pdf = require('../Model/noteSchema');

exports.getAllPdfs = async (req, res) => {
  try {
    const pdfs = await Pdf.find();
    res.status(200).json(pdfs);
  } catch (err) {
    res.status(406).json("can't get notes");
  }
};