import useLogin from "../hooks/useLogin";

export default function LogOutModal() {
  const { logout } = useLogin();

  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}
      <button
        className="btn btn-error"
        onClick={() => document.getElementById("my_modal_5").showModal()}
      >
        Logout
      </button>
      <dialog id="my_modal_5" className="modal modal-bottom sm:modal-middle">
        <div className="modal-box">
          <h3 className="font-bold text-lg">
            Are you Sure you want to logout?
          </h3>

          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}

              <div className="flex gap-3">
                <button className="btn btn-primary">No</button>
                <button onClick={logout} className="btn btn-error">
                  Logout
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
}
