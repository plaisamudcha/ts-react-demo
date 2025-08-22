interface ButtonProps {
  label: string;
  onClick: () => void;
}

type CardProps = {
  title: string;
  description?: string; // optional
};

function Card({ title, description }: CardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{description ?? "No description"}</p>
    </div>
  );
}

function Card1(props:{title:string; description?:string}) {
  return (
    <div >
      <h3>{props.title}</h3>
      <p>{props.description ?? "No description"}</p>
    </div>
  )
}


function Button({ label, onClick }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>;
}

const Button2 = ({label,onClick}:ButtonProps) => {
  return <button onClick={onClick}>{label}</button>
}


export {Button,Button2,Card,Card1}