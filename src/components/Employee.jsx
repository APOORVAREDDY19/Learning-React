import Projectcard from "./projectcard";
function Employee() {
    let Employes = [
        {
            id: 1,
            name: "apoorva",
            designation: "devvv"

        },
        {

            id: 2,
            name: "ajay",
            designation: "fullstack"

        },
        {
            id: 3,
            name: "priya",
            designation: "simply"
        }
    ]

    return (
        <>

            {
                Employes.map((Employe) => (
                    <Projectcard key ={Employe.id} name={Employe.name} designation={Employe.designation} />

                ))
            }



        </>
    )
}

export default Employee;