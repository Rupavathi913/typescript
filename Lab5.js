type Props = {
  isLoggedIn: boolean;
};

function Lab4(props: Props) {
  return (
    <>
      {props.isLoggedIn ? (
        <h2>Welcome User</h2>
      ) : (
        <h2>Please Login</h2>
      )}
    </>
  );
}

export default Lab4;
