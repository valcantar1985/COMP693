const employees = [
  {
    id    : 1,
    name  : "Victor Alcantar",
    ext   : 1985,
    email : "victor@vectacorp.com",
    title : "Cheif Executive Officer",
    dateHired : new Date('2018-08-15'),
    isEmployed: true
  },
  {
    id    : 2,
    name  : "Josue Alcantar",
    ext   : 2012,
    email : "josue@vectacorp.com",
    title : "Director of Sales",
    dateHired : new Date('2015-01-03'),
    isEmployed: false
  }
]


class EmployeeFilter extends React.Component {
  render(){
    return( <div>This is a place holder for the employee Filter</div> )
  }
}

class EmployeeTable extends React.Component {
  render(){

    const employeeRows = employees.map( employee => <EmployeeRow key={employee.id} employee = { employee } /> )

    return(
      <table className="bordered-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Extension</th>
            <th>Email</th>
            <th>Title</th>
            <th>Date Hired</th>
            <th>Currenty Employeed?</th>
          </tr>
        </thead>
        <tbody>
          { employeeRows }
        </tbody>
      </table>
    )
  }
}

class EmployeeRow extends React.Component {
  render(){

    const employee = this.props.employee

    return(
      <tr>
        <td>{ employee.name }</td>
        <td>{ employee.ext }</td>
        <td>{ employee.email }</td>
        <td>{ employee.title }</td>
        <td>{ employee.dateHired.toDateString() }</td>
        <td>{ employee.isEmployed ? "Yes" : "No"}</td>
      </tr>
    )
  }
}

class EmployeeAdd extends React.Component {
  render(){
    return(<div>This is a place holder for the employee Add</div>)
  }
}

class EmployeeList extends React.Component {
  render(){
    return(
      <React.Fragment>
        <h1>Employee Management System</h1>
        <EmployeeFilter />
        <hr />
        <EmployeeTable />
        <hr />
        <EmployeeAdd />
      </React.Fragment>
    )
  }
}

  ReactDOM.render(
    <EmployeeList />, document.getElementById('content')
  )
 