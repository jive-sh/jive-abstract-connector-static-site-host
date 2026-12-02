import { providerAbstract } from "jive-abstract-connector/tools/provider-abstract.ts";
import { runResourceCli } from "jive-abstract-connector/tools/resource-cli/public/cli.ts";
import { name, version } from "../../package.json";
import { staticSiteHost } from "../internal/public/static-site-host";

runResourceCli({ abstract: providerAbstract({ packageName: name, provider: staticSiteHost, exportName: "staticSiteHost", componentApiType: "StaticSiteHostComponentApi" }), version });
