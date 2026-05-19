import React from "react";

class TimerOne extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      time: 0,
      count: 0,
      timerOn: false,
    };
    this.timer = null;
    console.log("TimerOne constructor", props);
  }
  static getDerivedStateFromProps(props, state) {
    console.log("TimerOne getDerivedStateFromProps", props, state);
    return null;
  }

  shouldComponentUpdate(nextProps, nextState) {
    // (parameter)nextProps:any
    // console.log(this.state.time);
    return nextProps.timerOn !== this.props.timerOn || nextState.time % 5 === 0;
  }
  
  handleIncrease = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  handleDecrease = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  componentDidMount() {
    console.log("TimerOne componentDidMount", this.props);
    if (this.props.timerOn) {
      this.timer = setInterval(() => {
        this.setState((prevState) => ({
          time: prevState.time + 1,
        }));
      }, 1000);
    }
  }
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("TimerOne getSnapshotBeforeUpdate", prevProps, prevState);
    console.log("TimerOne getSnapshotBeforeUpdate", prevState.count);
    return null;
  }

  componentDidUpdate(prevProps) {
    if (prevProps.timerOn !== this.props.timerOn) {
      if (this.props.timerOn) {
        this.timer = setInterval(() => {
          this.setState((prevState) => ({
            time: prevState.time + 1,
          }));
        }, 1000);
      } else {
        clearInterval(this.timer);
      }
    }
  }

 componentWillUnmount(){
    console.log("TimerOne componentWillUnmount");
 }

  render() {
    console.log("TimerOne render", this.state.time);
    return (
      <>
        <h1>Counter</h1>
        <button onClick={this.handleIncrease}>Increase Count</button>
        <button onClick={this.handleDecrease}>Decrease Count</button>
        <p>Count: {this.state.count}</p>
       <p>Time: {new Date(this.state.time * 1000).toISOString().slice(11, 19)}</p>
      </>
    );
  }
}

export default TimerOne;
