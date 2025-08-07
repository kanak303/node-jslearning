// import path from 'path'
// // join two or more file 

// const fullpath=path.join('/path','index.py','file.java')
// console.log("files join=",fullpath);

// index.py,text.java

// const extname = path.extname('resume.docx')
// console.log("extname=",extname);
// if (extname=='.pdf') {
//   console.log("ok")

// }else{
//   console.log('not supported');
  
// }


import path from 'path'

const extname = path.extname('resume.docx');
console.log("extname =", extname);

if (extname === '.pdf') {
  console.log("ok");
} else {
  console.log("not supported");
}


