const Header = ({course}) => <h2>{course}</h2>

const Content = ({parts}) => {
    return (
        <>
            {parts.map(part =>
                <Part key={part.id} part={part} />
            )}
        </>
    )
}

const Part = ({part}) => <p>{part.name} {part.exercises}</p>

const Total = ({parts}) => {
    const total = parts.reduce((s, p) => {
      return s + p.exercises  
    }, 0)
  
    return <p><b>Total of {total} exercises</b></p>
}

const Course = ({course}) => {
    const parts = course.parts

    return (
        <>
            <Header course={course.name} />
            <Content parts={parts} />
            <Total parts={parts} />
        </>
    )
}

export default Course