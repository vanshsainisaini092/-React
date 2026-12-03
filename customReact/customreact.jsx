function customRender(reactElement,container){
//   const docElement=document.createElement(reactElement.type);
//   docElement.innerHTML=reactElement.children
//   docElement.setAttribute('href',reactElement.props.href);
//   docElement.setAttribute('target',reactElement.props.target);
// container.appendChild(docElement);

//using for loop

const docElement=document.createElement(reactElement.type);
 docElement.innerHTML=reactElement.children;
 for(const prop in reactElement.props){
    if(prop=='children')continue;
docElement.setAttribute(prop,reactElement.props[prop]);
 }
container.appendChild(docElement);
}

const reactElement={
    type:'a',
    props:{
        href:'cult.com',
        target:'blank'
    },
    children:'click me on uigug website'
};
const mainContainer=document.getElementById('root');
customRender(reactElement,mainContainer);