import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Mondher Farhat",
        bio: "A passionate full-stack developer who loves building things.",
        imgSrc: "https://www.w3schools.com/howto/img_avatar.png",
        profession: "Software Engineer",
      },
      shows: false,
      timeSinceMount: 0, // seconds since component mounted
    };
    this.toggleShow = this.toggleShow.bind(this);
  }

  componentDidMount() {
    // start a timer that increments timeSinceMount every second
    this.timerId = setInterval(() => {
      this.setState((prev) => ({ timeSinceMount: prev.timeSinceMount + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    // important: clear the interval when component unmounts
    clearInterval(this.timerId);
  }

  toggleShow() {
    this.setState((prev) => ({ shows: !prev.shows }));
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ padding: 20, textAlign: "center" }}>
        <h1>React Class Component — Checkpoint</h1>

        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        <p>Time since component mounted: {timeSinceMount} seconds</p>

        {shows && (
          <div style={{ margin: "20px auto", maxWidth: 320, textAlign: "left" }}>
            <img
              src={person.imgSrc}
              alt="avatar"
              style={{ width: "100%", borderRadius: 8 }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
