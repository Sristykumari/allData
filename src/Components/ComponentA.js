// import React from 'react';
// import ComponentB from './ComponentB';

// class ComponentA extends React.Component {
//     constructor(props) {
//         super(props);
//         this.state = {
//             name: 'Component A',
//             data: []
//         };
//         console.log('Component A constructor', this.props);
       
//     }     
    
//     static getDerivedStateFromProps(props, state) {
//         console.log('Component A getDerivedStateFromProps', props, state);
//         return null;
//     }
    
//     componentDidMount(){
//       console.log('Component A componentDidMount', this.props);
//        fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(data => this.setState({data:[data]}))
//     }

//     render() {
//         console.log('Component A render', this.state.data);
//         return (
//             <>
//                 <h1>{this.state.name}</h1>
//                 <ComponentB />
//                 <ul> {
//                     this.state.data.map((d)=>{
//                     return (
//                         <li key={d.id}>{d.title}</li>
//                     )
//                 })
//                 }
//                 </ul>
//             </>
//         );
//     }
// }

// export default ComponentA;