import useAuthStore from "../../../app/store/authSlice"

const HomePage = () => {
  const role = useAuthStore((state) => state.role)
  return (
    <>
      <h1>Home Page</h1>
      <p>You are {role}</p>
    </>

  )
}

export default HomePage
