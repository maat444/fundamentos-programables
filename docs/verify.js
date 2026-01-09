#!/usr/bin/env node

/**
 * Verificador de Integridad - Fundamentos de Programación
 * 
 * Este archivo lista todos los archivos que deben estar presentes
 * en el proyecto para que funcione correctamente.
 */

const fs = require('fs');
const path = require('path');

const requiredFiles = {
  'root': [
    'index.html',
    'README.md',
    'LICENSE',
    '.gitignore',
    '_config.yml',
    'package.json',
    'site.json',
    'GUIA_RAPIDA.md',
    'DEPLOY.md',
    'CONTRIBUTING.md',
    'FAQ.md',
    'ESTRUCTURA.md',
    'ESTADISTICAS.md',
    'start-server.bat',
    'start-server.sh'
  ],
  'assets': [
    'styles.css',
    'script.js'
  ],
  'pages': [
    'README.md'
  ]
};

const checkProject = () => {
  console.log('🔍 Verificando integridad del proyecto...\n');
  
  let allGood = true;
  
  Object.entries(requiredFiles).forEach(([folder, files]) => {
    const folderPath = folder === 'root' ? '.' : folder;
    console.log(`📁 ${folder === 'root' ? 'Raíz' : folder}/`);
    
    files.forEach(file => {
      const filePath = path.join(folderPath, file);
      const exists = fs.existsSync(filePath);
      
      if (exists) {
        const stats = fs.statSync(filePath);
        const size = (stats.size / 1024).toFixed(2);
        console.log(`  ✅ ${file} (${size} KB)`);
      } else {
        console.log(`  ❌ ${file} - FALTA`);
        allGood = false;
      }
    });
    console.log('');
  });
  
  if (allGood) {
    console.log('✨ ¡Proyecto completo y verificado!');
    process.exit(0);
  } else {
    console.log('⚠️  Algunos archivos están faltando.');
    process.exit(1);
  }
};

// Ejecutar verificación
checkProject();
