# jive-abstract-connector-static-site-host

The Jive abstract for static site hosts: sites. It declares the provider's resource types, each with its CRUD functions, and
builds a connector's contract from them. A connector extends it as
`jive-connector-static-site-host-<system>`: a Convex component exposing `StaticSiteHostComponentApi`, plus its connect code
([jive-abstract-connector](https://github.com/jive-sh/jive-abstract-connector)).

The definition is in `src/internal/public/static-site-host.ts`. A connector's scaffold writes its functions and validators from
it, and its build fails when the component differs from the contract.
