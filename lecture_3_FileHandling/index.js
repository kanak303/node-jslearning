import { readFile, writeFile, appendFile, mkdir } from "fs/promises";
// read file content 
const read_file=async(fileName)=>{
  const data=await readFile(fileName,'utf-8');
  console.log(data);
  
}
// read_file('sample.txt')


// create file

const create_file= async(fileName,content)=>{
  const datas= await writeFile(fileName,content)
  console.log("file created succuseefully");
  
}
// create_file("ai.py","This is a testing file")


// add content to file 

const append_file=async(fileName,content)=>{
await appendFile(fileName,content);
console.log("Extra content added successfuly");

}
// append_file('ai.py', " This is my extra content")


// create folder or directctory

const create_dir=async(dir)=>{
await mkdir(dir,{recursive:true})
}
// create_dir('public')/
create_dir('src/py')