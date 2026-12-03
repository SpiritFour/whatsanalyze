/**
 * One time zone for every test run. A Signal export stores instants, which
 * the site shows in the viewer's time zone, so tests/importers can only say
 * what a chat looks like for one: the fixtures are written in Berlin's.
 * Set here, before any test runs, because Jest hands each test file its own
 * copy of process.env, where setting TZ changes nothing.
 */
module.exports = async () => {
  process.env.TZ = "Europe/Berlin";
};
