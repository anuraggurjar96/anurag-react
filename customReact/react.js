// 1. Element ko HTML me render karne wala function
function customRender(reactElement, container) {
  // DOM element create kiya
  const domElement = document.createElement(reactElement.type)
  
  // Sahi spelling 'children' use ki
  domElement.innerHTML = reactElement.children

  // Loop chala kar saare attributes set kiye
  for (const prop in reactElement.props) {
    if (prop === 'children') continue;
    domElement.setAttribute(prop, reactElement.props[prop])
  }
  
  // Container me add kiya
  container.appendChild(domElement)
}

// 2. React ke jaisa custom element object (Spelling fixed here too)
const reactElement = {
  type: 'a',
  props: {
    href: 'https://google.com',
    target: '_blank'
  },
  children: 'Click here to go to Google' 
}

// 3. HTML ke root div ko select kiya
const mainContainer = document.querySelector('#root')

// 4. Custom render function ko chalaya
customRender(reactElement, mainContainer)
