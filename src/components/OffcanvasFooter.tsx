import ThemeSwitch from "./ThemeSwitch.tsx";

const OffcanvasFooter = () => {
  return (
    <div className="row m-0 footer">
      <div className="col-12 p-0">
        <span><b>Signed in as:</b></span>
        {/*TODO: Change to user name*/}
        <span>username</span>
      </div>

      <div className="col-12 p-0 mt-3 d-flex align-items-center switch-wrap">
        <span>Appearance</span>
        <ThemeSwitch/>
      </div>
    </div>
  )
}

export default OffcanvasFooter;