 import React from 'react';
 import { Link } from 'react-router-dom';
 
 function Navigation() {
   return (
     <header>
-      <h1>Aplikasi Catatan</h1>
+      <div className="brand">
+        <span className="brand__badge">✨</span>
+        <div>
+          <h1>Aplikasi Catatan</h1>
+          <p className="brand__tagline">Workspace personal yang lebih premium</p>
+        </div>
+      </div>
       <nav className="navigation">
         <ul>
           <li><Link to="/">Aktif</Link></li>
           <li><Link to="/archives">Arsip</Link></li>
         </ul>
       </nav>
     </header>
   );
 }
 