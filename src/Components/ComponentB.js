
import React from 'react';

class ComponentB extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            name: 'Component B'
        }
        console.log('Component B constructor', this.props);
    }
   static getDerivedStateFromProps(props, state) {
        console.log('Component B getDerivedStateFromProps', props, state);
        return null;
    }
    componentDidMount(){
        console.log('Component B componentDidMount', this.props);
    }   
    render() {
        console.log('Component B render', this.state.name);
        return (
            <div>
                <h1>{this.state.name}</h1>
            </div>
        );
    }
}

export default ComponentB;