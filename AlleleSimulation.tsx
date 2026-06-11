// AlleleSimulation.tsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ALLELES = { Y: 'Yellow (Dominant)', y: 'Green (Recessive)' };

function getGenotypePhenotype(genotype: string) {
  return genotype.includes('Y') ? 'Yellow' : 'Green';
}

export default function AlleleSimulation() {
  const [parent1, setParent1] = useState(['', '']);
  const [parent2, setParent2] = useState(['', '']);
  const [results, setResults] = useState<null | {
    punnett: string[][],
    offspring: string[],
    p1: string[],
    p2: string[],
    yellow: number,
    green: number
  }>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showValidation, setShowValidation] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  function handleAlleleClick(parent: 1 | 2, idx: 0 | 1, value: string) {
    if (parent === 1) {
      const next = [...parent1];
      next[idx] = value;
      setParent1(next);
    } else {
      const next = [...parent2];
      next[idx] = value;
      setParent2(next);
    }
    // Reset results and validation when changing alleles
    setResults(null);
    setShowValidation(false);
  }

  function randomAlleles() {
    const alleles = ['Y', 'y'];
    setParent1([alleles[Math.floor(Math.random()*2)], alleles[Math.floor(Math.random()*2)]]);
    setParent2([alleles[Math.floor(Math.random()*2)], alleles[Math.floor(Math.random()*2)]]);
    setResults(null);
    setShowValidation(false);
  }

  function clearAll() {
    setParent1(['', '']);
    setParent2(['', '']);
    setResults(null);
    setShowValidation(false);
    setUserAnswer('');
  }

  function validateAnswer() {
    const correctAnswer = 'Yellow';
    const correct = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    setIsCorrect(correct);
    setShowValidation(true);
  }

  function validateInputs() {
    return parent1[0] && parent1[1] && parent2[0] && parent2[1];
  }

  function generatePunnettSquare() {
    if (!validateInputs()) {
      alert('Please select alleles for both parents!');
      return;
    }
    const p1_alleles = parent1;
    const p2_alleles = parent2;
    const punnett: string[][] = [];
    const offspring: string[] = [];
    for (let i = 0; i < 2; i++) {
      const row: string[] = [];
      for (let j = 0; j < 2; j++) {
        let genotype = '';
        if (p1_alleles[i] === 'Y' || p2_alleles[j] === 'Y') {
          genotype = 'Y' + (p1_alleles[i] !== 'Y' ? p1_alleles[i] : p2_alleles[j]);
        } else {
          genotype = 'yy';
        }
        row.push(genotype);
        offspring.push(genotype);
      }
      punnett.push(row);
    }
    const yellow = offspring.filter(g => getGenotypePhenotype(g) === 'Yellow').length;
    const green = offspring.length - yellow;
    setResults({ punnett, offspring, p1: p1_alleles, p2: p2_alleles, yellow, green });
  }

  return (
    <div style={{ 
      maxWidth: 800, 
      margin: '20px auto', 
      background: '#f8f9fa', 
      padding: 24, 
      borderRadius: 12,
      color: '#2c3e50',
      minHeight: 'calc(100vh - 40px)',
      boxSizing: 'border-box',
      overflow: 'auto'
    }}>
      <Link to="/">
        <button style={{ 
          marginBottom: 16,
          background: '#6c757d',
          color: 'white',
          border: 'none',
          padding: '8px 16px',
          borderRadius: 6,
          cursor: 'pointer'
        }}>← Back</button>
      </Link>
      <h2 style={{ color: '#2c3e50', marginBottom: 16 }}>Allele Genetics Simulation</h2>
      <div style={{ color: '#495057', marginBottom: 20 }}>
        <div style={{ fontWeight: 'bold', marginBottom: 8 }}>Instructions:</div>
        <ul style={{ textAlign: 'left', margin: '0 auto', maxWidth: 400, color: '#495057' }}>
          <li>Y = Yellow (Dominant)</li>
          <li>y = Green (Recessive)</li>
          <li>Select alleles for each parent</li>
          <li>Generate Punnett square to see offspring</li>
        </ul>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 24, flexWrap: 'wrap' }}>
        <div style={{ background: '#fff', padding: 16, borderRadius: 8, minWidth: 200, border: '1px solid #dee2e6' }}>
          <div style={{ fontWeight: 'bold', marginBottom: 12, color: '#495057' }}>Parent 1 Alleles</div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ color: '#495057', marginBottom: 8 }}>Allele 1: {parent1[0] || '?'}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                onClick={() => handleAlleleClick(1, 0, 'Y')}
                style={{ 
                  background: parent1[0] === 'Y' ? '#f1c40f' : '#e9ecef',
                  color: parent1[0] === 'Y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Y (Yellow)
              </button>
              <button 
                onClick={() => handleAlleleClick(1, 0, 'y')}
                style={{ 
                  background: parent1[0] === 'y' ? '#27ae60' : '#e9ecef',
                  color: parent1[0] === 'y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                y (Green)
              </button>
            </div>
          </div>
          <div>
            <div style={{ color: '#495057', marginBottom: 8 }}>Allele 2: {parent1[1] || '?'}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                onClick={() => handleAlleleClick(1, 1, 'Y')}
                style={{ 
                  background: parent1[1] === 'Y' ? '#f1c40f' : '#e9ecef',
                  color: parent1[1] === 'Y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Y (Yellow)
              </button>
              <button 
                onClick={() => handleAlleleClick(1, 1, 'y')}
                style={{ 
                  background: parent1[1] === 'y' ? '#27ae60' : '#e9ecef',
                  color: parent1[1] === 'y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                y (Green)
              </button>
            </div>
          </div>
        </div>
        <div style={{ background: '#fff', padding: 16, borderRadius: 8, minWidth: 200, border: '1px solid #dee2e6' }}>
          <div style={{ fontWeight: 'bold', marginBottom: 12, color: '#495057' }}>Parent 2 Alleles</div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ color: '#495057', marginBottom: 8 }}>Allele 1: {parent2[0] || '?'}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                onClick={() => handleAlleleClick(2, 0, 'Y')}
                style={{ 
                  background: parent2[0] === 'Y' ? '#f1c40f' : '#e9ecef',
                  color: parent2[0] === 'Y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Y (Yellow)
              </button>
              <button 
                onClick={() => handleAlleleClick(2, 0, 'y')}
                style={{ 
                  background: parent2[0] === 'y' ? '#27ae60' : '#e9ecef',
                  color: parent2[0] === 'y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                y (Green)
              </button>
            </div>
          </div>
          <div>
            <div style={{ color: '#495057', marginBottom: 8 }}>Allele 2: {parent2[1] || '?'}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                onClick={() => handleAlleleClick(2, 1, 'Y')}
                style={{ 
                  background: parent2[1] === 'Y' ? '#f1c40f' : '#e9ecef',
                  color: parent2[1] === 'Y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Y (Yellow)
              </button>
              <button 
                onClick={() => handleAlleleClick(2, 1, 'y')}
                style={{ 
                  background: parent2[1] === 'y' ? '#27ae60' : '#e9ecef',
                  color: parent2[1] === 'y' ? 'white' : '#495057',
                  border: '1px solid #ced4da',
                  padding: '8px 16px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                y (Green)
              </button>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
        <button 
          onClick={generatePunnettSquare} 
          style={{ 
            background: '#007bff', 
            color: 'white', 
            fontWeight: 'bold', 
            padding: '0.6em 2em', 
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Generate Punnett Square
        </button>
        <button 
          onClick={randomAlleles} 
          style={{ 
            background: '#dc3545', 
            color: 'white', 
            padding: '0.6em 2em', 
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Random Alleles
        </button>
        <button 
          onClick={clearAll} 
          style={{ 
            background: '#6c757d', 
            color: 'white', 
            padding: '0.6em 2em', 
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Clear All
        </button>
      </div>
      {results && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 16, border: '1px solid #dee2e6' }}>
            <div style={{ fontWeight: 'bold', marginBottom: 8, color: '#495057' }}>Parent Information</div>
            <div style={{ color: '#495057' }}>
              <span style={{ marginRight: 24 }}>Parent 1: {results.p1[0]}{results.p1[1]}</span>
              <span>Parent 2: {results.p2[0]}{results.p2[1]}</span>
            </div>
          </div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 8, marginBottom: 16, border: '1px solid #dee2e6' }}>
            <div style={{ fontWeight: 'bold', marginBottom: 8, color: '#495057' }}>Punnett Square</div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
                <tbody>
                  <tr>
                    <td style={{ width: 60, height: 40 }}></td>
                    <td style={{ width: 60, height: 40, background: results.p2[0] === 'Y' ? '#f1c40f' : '#27ae60', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #333' }}>{results.p2[0]}</td>
                    <td style={{ width: 60, height: 40, background: results.p2[1] === 'Y' ? '#f1c40f' : '#27ae60', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #333' }}>{results.p2[1]}</td>
                  </tr>
                  <tr>
                    <td style={{ width: 60, height: 40, background: results.p1[0] === 'Y' ? '#f1c40f' : '#27ae60', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #333' }}>{results.p1[0]}</td>
                    <td style={{ width: 60, height: 40, background: getGenotypePhenotype(results.punnett[0][0]) === 'Yellow' ? '#f1c40f' : '#27ae60', color: 'white', textAlign: 'center', fontWeight: 'bold', border: '1px solid #333' }}>{results.punnett[0][0]}<br/>({getGenotypePhenotype(results.punnett[0][0])})</td>
                    <td style={{ width: 60, height: 40, background: getGenotypePhenotype(results.punnett[0][1]) === 'Yellow' ? '#f1c40f' : '#27ae60', color: 'white', textAlign: 'center', fontWeight: 'bold', border: '1px solid #333' }}>{results.punnett[0][1]}<br/>({getGenotypePhenotype(results.punnett[0][1])})</td>
                  </tr>
                  <tr>
                    <td style={{ width: 60, height: 40, background: results.p1[1] === 'Y' ? '#f1c40f' : '#27ae60', color: 'white', fontWeight: 'bold', textAlign: 'center', border: '1px solid #333' }}>{results.p1[1]}</td>
                    <td style={{ width: 60, height: 40, background: getGenotypePhenotype(results.punnett[1][0]) === 'Yellow' ? '#f1c40f' : '#27ae60', color: 'white', textAlign: 'center', fontWeight: 'bold', border: '1px solid #333' }}>{results.punnett[1][0]}<br/>({getGenotypePhenotype(results.punnett[1][0])})</td>
                    <td style={{ width: 60, height: 40, background: getGenotypePhenotype(results.punnett[1][1]) === 'Yellow' ? '#f1c40f' : '#27ae60', color: 'white', textAlign: 'center', fontWeight: 'bold', border: '1px solid #333' }}>{results.punnett[1][1]}<br/>({getGenotypePhenotype(results.punnett[1][1])})</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ background: '#fff', padding: 16, borderRadius: 8, border: '1px solid #dee2e6' }}>
            <div style={{ fontWeight: 'bold', marginBottom: 8, color: '#495057' }}>Analysis Results</div>
            <div style={{ color: '#495057', marginBottom: 8 }}>Possible Offspring Genotypes: {results.offspring.join(', ')}</div>
            <div style={{ marginTop: 8, color: '#495057' }}>Phenotype Tally:</div>
            <ul style={{ textAlign: 'left', margin: '0 auto', maxWidth: 400, color: '#495057' }}>
              <li>Yellow (Dominant): {results.yellow}</li>
              <li>Green (Recessive): {results.green}</li>
            </ul>
            <div style={{ color: '#495057' }}>Observed Ratio: {results.yellow}:{results.green} (Yellow:Green)</div>
          </div>
          
          {/* Question Section */}
          <div style={{ background: '#e3f2fd', padding: 16, borderRadius: 8, border: '1px solid #bbdefb', marginTop: 16 }}>
            <div style={{ fontWeight: 'bold', marginBottom: 12, color: '#1976d2', fontSize: '1.1rem' }}>
              📝 Question: Which trait is dominant in this cross?
            </div>
            <div style={{ marginBottom: 12 }}>
              <input 
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Type your answer here (e.g., Yellow or Green)"
                style={{
                  padding: '8px 12px',
                  border: '1px solid #90caf9',
                  borderRadius: 4,
                  width: '250px',
                  fontSize: '1rem'
                }}
              />
            </div>
            <button 
              onClick={validateAnswer}
              disabled={!userAnswer.trim()}
              style={{
                background: userAnswer.trim() ? '#1976d2' : '#9e9e9e',
                color: 'white',
                border: 'none',
                padding: '8px 20px',
                borderRadius: 4,
                cursor: userAnswer.trim() ? 'pointer' : 'not-allowed',
                fontWeight: 'bold',
                marginRight: 12
              }}
            >
              Check Answer
            </button>
            
            {showValidation && (
              <div style={{
                marginTop: 12,
                padding: '12px',
                borderRadius: 4,
                background: isCorrect ? '#e8f5e8' : '#ffebee',
                border: `1px solid ${isCorrect ? '#4caf50' : '#f44336'}`,
                color: isCorrect ? '#2e7d32' : '#c62828'
              }}>
                {isCorrect ? (
                  <div>
                    <strong>✅ Correct!</strong> Yellow is the dominant trait because it appears in offspring even when paired with the recessive green allele (y).
                  </div>
                ) : (
                  <div>
                    <strong>❌ Not quite right.</strong> Look at the phenotype results above. Which color appears more frequently in the offspring? The dominant trait will be expressed even when paired with a recessive allele.
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div style={{ background: '#fff', padding: 16, borderRadius: 8, border: '1px solid #dee2e6', marginTop: 16 }}>
            <div style={{ fontWeight: 'bold', marginBottom: 8, color: '#495057' }}>Key Learning Points</div>
            <ul style={{ textAlign: 'left', margin: '0 auto', maxWidth: 500, color: '#495057' }}>
              <li><strong>Dominant alleles (Y)</strong> are expressed even when paired with recessive alleles</li>
              <li><strong>Recessive alleles (y)</strong> are only expressed when paired together (yy)</li>
              <li><strong>Genotype</strong> refers to the allele combination (YY, Yy, yy)</li>
              <li><strong>Phenotype</strong> refers to the observable trait (Yellow or Green)</li>
              <li><strong>Punnett squares</strong> help predict the probability of trait inheritance</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
} 