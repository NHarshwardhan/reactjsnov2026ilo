
export default function Customer(props) {
  return (
    <div>
          {props.name}
          {/* right? */}

          {/* Want to access content coming
              between start and end tag
          */}

           {props.children}
    </div>
  )
}
