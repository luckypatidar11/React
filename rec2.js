const element1=React.createElement('h1',{id:"first" ,  style:{ backgroundColor:"blue",fontSize:"25px",color:"white"}},"Hello coder army");
const element2=React.createElement('h1',{id:"second" ,  style:{ backgroundColor:"blue",fontSize:"25px",color:"white"}},"kese ho sab");


const div1=React.createElement('div',{},[element1,element2])
const roots=ReactDOM.createRoot(document.getElementById('root'));

 
//roots.render(element1);
//roots.render(element2);

roots.render(div1)



