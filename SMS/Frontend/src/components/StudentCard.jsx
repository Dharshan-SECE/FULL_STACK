
function StudentCard(props){

    return(
        <div>
            <p className="text-lg font-bold l">
                {props.Name}
            </p>
            <p className="text-sm ">
                {props.roll}
            </p>
        </div>
    )
}
export default StudentCard