<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:output method="html"/>

  <xsl:template match="/">
    <html>
      <head><title>Books Table</title></head>
      <body>
        <h2>Books</h2>
        <table border="1">
          <tr>
            <th>S/N</th>
            <th>Title</th>
            <th>Genre</th>
            <th>Author</th>
            <th>Price</th>
          </tr>
          <xsl:for-each select="library/book">
            <tr>
              <td><xsl:value-of select="position()" /></td>
              <td><xsl:value-of select="title" /></td>
              <td><xsl:value-of select="genre" /></td>
              <td><xsl:value-of select="author" /></td>
              <td><xsl:value-of select="price" /></td>
            </tr>
          </xsl:for-each>
        </table>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
