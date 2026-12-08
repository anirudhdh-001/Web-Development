import React, { memo } from "react";

// function ChildComponents() {
//     console.log("ChildComponents");
//   return (
//     <div>ChildComponents</div>
//   )
// }

const ChildComponent = memo(() => {
  return <div>ChildComponents</div>;
});

export default ChildComponent;
