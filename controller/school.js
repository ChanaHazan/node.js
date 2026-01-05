const fs=require('fs')

exports.getStudentDetails = (req, res) => {
    res.send("students details")
}

exports.getName = (req, res) => {
    res.send("Name")
}

exports.addStudent = (req, res) => {
    res.send("student added")
}

exports.grade = (req, res) => {
  res.send("---grade----")
}

exports.deleteStudentById = (req, res) => {
    res.send("deleted Student By Id")
}

exports.updateMark = (req, res) => {
    res.send("updated Mark")
}

exports.createFile = (req, res) => {
    res.send("File created with students!")
}

exports.returnData=(req,res)=>{
    res.send("data...")
}
