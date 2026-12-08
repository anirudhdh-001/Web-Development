import React from "react";

function withAuth(Component) {
  return function () {
    return <Component />;
  };
}

export default withAuth;
