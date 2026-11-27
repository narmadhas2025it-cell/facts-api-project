// //array methods
// //push pop shift unshift map filter
// let numbers=[1,2,3,4];
// numbers.pop();
// numbers.push(5);
// numbers.unshift(0,30);
// numbers.shift();
// console.log(numbers);

// let num=[1,2,3,4]
// // for(let i=0;i<num.length;i++){
// //     num[i]=num[i]*2;
// // }

// let res=num.map((n)=>{
//     return n*2
// })
// console.log(res);

// let odd=num.filter(n=>{
//     return n%2!=0
// })
// console.log(odd)

const linkedinJobs = [
  {
    id: 101,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Bengaluru, Karnataka (Hybrid)",
    salary: 1400000
  },
  {
    id: 102,
    title: "Full Stack Engineer",
    company: "CloudScale India",
    location: "Remote",
    salary: 1850000
  },
  {
    id: 103,
    title: "AI Community Intelligence Engineer",
    company: "Kyanon Digital",
    location: "Remote",
    salary: 2150000
  },
  {
    id: 104,
    title: "Backend Node.js Developer",
    company: "FinEdge Systems",
    location: "Chennai, Tamil Nadu (On-site)",
    salary: 1200000
  },
  {
    id: 105,
    title: "UI/UX Product Designer",
    company: "PixelCraft Studio",
    location: "Hyderabad, Telangana (Hybrid)",
    salary: 1100000
  }
];

let fil=linkedinJobs.filter((n)=>{
    return n.salary>1500000;
})
console.log(fil);
console.log(linkedinJobs.title);