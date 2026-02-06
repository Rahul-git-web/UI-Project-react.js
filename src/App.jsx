import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";

function App() {
  const user = [
    {
      cardNo: '1',
       img: "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        intro: "Prime customers that have access to bank credit and are satisfied with the current product",
         tag: "Satisfied",
         color: "royalblue"
         
       },
         {
          cardNo: '2',
       img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        intro: "Prime customers that have access to bank credit and are not satisfied  with the current service",
         tag: "Underserved",
         color: "royalblue"
       },
         {
          cardNo: '3',
       img: "https://images.unsplash.com/photo-1507206130118-b5907f817163?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        intro: "Customers from near-prime and sub-prime segments with no access to bank credit",
         tag: "Underbanked",
         color: "green"
       }
      ];

  return (
    <>
      <Section1 user={user} />
      <Section2 />
    </>
  );
}

export default App;
