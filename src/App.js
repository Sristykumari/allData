import React from 'react';
// import TimerOne from './Components/TimerOne';
import ComponentA from './Components/ComponentA';
import ErrorBoundary from './ErrorBoundary';
class  App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      timerOn: false,
    };
  }

  handleMount = () => {
    this.setState((prevState) => (  
      { timerOn: !prevState.timerOn }
    ));
  }

  render() {
    return (
      <>
       {/* <TimerOne timerOn={this.state.timerOn} />
        <button onClick={this.handleMount}>{this.state.timerOn ? "STOP" : "START"}</button> */}
         <ErrorBoundary>
         <ComponentA />
         </ErrorBoundary>
      </>
    );
  }
}

export default App;
