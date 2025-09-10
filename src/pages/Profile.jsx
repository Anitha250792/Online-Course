import React, { Component } from "react";
import { UserContext } from "../context/UserContext";

class Profile extends Component {
  static contextType = UserContext;

  state = { name: "" };

  componentDidMount() {
    this.setState({ name: this.context.user.name });
  }

  handleChange = (e) => this.setState({ name: e.target.value });

  handleSubmit = (e) => {
    e.preventDefault();
    this.context.login(this.state.name);
  };

  render() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 pt-20">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Your Profile</h1>
          <form onSubmit={this.handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium">Name</label>
              <input
                type="text"
                value={this.state.name}
                onChange={this.handleChange}
                className="mt-2 w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:scale-105 transition"
            >
              Update Profile
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default Profile;
