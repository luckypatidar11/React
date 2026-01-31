//create element 

//Styles ={fontSize:"30px",backgroundColor:"blue", color:"white"}

/*const React={
    createElement:function(tag,Styles,children){
        const element=document.createElement(tag);

        if(typeof children === 'object'){
            for(let val of children)
                element.append(val);
        }
        else

        element.innerText= children;
       for(let key in Styles){
        element.style[key]=Styles[key]
       }
        return element;

    }

}


const reactdom={
    render:function(element,root){
        root.append(element)
    }
}

const header1= React.createElement('h1',{fontSize:"30px",backgroundColor:"blue", color:"white"}, "hello coder army" )
const header2= React.createElement('h2', {fontSize:"25px",backgroundColor:"black", color:"white"}, "kese ho sb")



reactdom.render(header1,document.getElementById('root'))
reactdom.render(header2,document.getElementById('root'))



/*const header1= document.createElement('h1');
header1.innerHTML="hello coder army";
header1.style.backgroundColor="blue";
header1.style.fontSize="30px
"

/////

const header2= document.createElement('h1');
header2.innerHTML="kese ho";
header2.style.backgroundColor="black";
header2.style.fontSize="30px";
header2.style.color="white"
*/
//////
//const root= document.getElementById("root")
//root.append(header1)
//root.append(header2)


/*const li1= React.createElement('li',{},"HTML")
const li2= React.createElement('li',{},"CSS")
const li3= React.createElement('li',{},"JS")

const Ul= React.createElement('ul',{fontSize:"25px",backgroundColor:"black", color:"white"},[li1,li2,li3])

reactdom.render(Ul,document.getElementById('root'))

*/
