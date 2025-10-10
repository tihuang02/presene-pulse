{ pkgs }:

let
  pythonPackages = pkgs.pythonPackages;
in
pythonPackages.buildPythonApplication {
  pname = "presencepulse";
  version = "0.1.1";
  src = ./.;
  propagatedBuildInputs = [
    pythonPackages.aiohttp
    pythonPackages.setuptools
    pythonPackages.pychrome
    pkgs.ungoogled-chromium
    pkgs.lsof
  ];
  pyproject = true;
  installPhase = ''
    runHook preInstall

    python setup.py install --prefix $out

    runHook postInstall
  '';
}
