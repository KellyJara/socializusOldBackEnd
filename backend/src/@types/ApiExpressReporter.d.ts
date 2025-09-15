module 'api-express-exporter' {
  /**
   * 🇬🇧 Options for the ApiExpressExporter
   * 🇫🇷 Options pour l'ApiExpressExporter
   *
   * @param host - host string for the metrics server. Defaults to 127.0.0.1
   * @param port - port that metrics server listens on. Defaults to 9991
   * @param urlPatternMaker - function to create the url pattern matcher, defaults to (path) =\> new UrlPattern(path, \{ segmentNameCharset: "a-zA-Z0-9_ \})
   * @param normalizePath - Set this to false to use the original url instead of cleaned up ones.
   * @param createServer - Set this to false to not create the exporter server endpoint
   * @param logger - Use this to pass in a custom logger function. Useful when you're using pino, bunyan, winston, or another custom logger. Defaults to console.log
   * @param discardUnmatched - Set this to false to not discard unmatched paths
   */
  type ApiExpressExporterOptions = {
    host?: string;
    port?: number;
    urlPatternMaker?: (path: string) => never;
    normalizePath?: boolean;
    createServer?: boolean;
    logger?: typeof console.log;

    discardUnmatched?: boolean;
  };

  export default function makeApiMiddleware(
    options?: ApiExpressExporterOptions
  ): never;
}
