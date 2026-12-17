import Button from "../components/common/Button";
import Container from "../components/common/Container";

const NotFound = () => {
  return (
    <>
      <title>Page not found | VihaRa</title>
      <meta
        name="description"
        content="The page you are looking for doesn't exist or has been moved."
      />

      <section className="bg-brand pt-40 pb-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            {/* Heading */}
            <p className="font-serif text-7xl text-white">404</p>
            <h1 className="mt-4 font-serif text-3xl text-white">Page not found</h1>
            <p className="mt-4 text-lg text-white/80">
              The page you are looking for doesn't exist or has been moved.
            </p>

            {/* Links */}
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button to="/" variant="light">
                Return home
              </Button>
              <Button to="/explore" variant="outlineLight">
                Explore Himachal
              </Button>
              <Button to="/aiva" variant="outlineLight">
                Meet AiVa
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default NotFound;
