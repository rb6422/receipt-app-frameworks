import React from 'react';
import type { Recipe } from '../types/types';

export default function RecipeModal({ recipe, onClose }: { recipe: Recipe; onClose: () => void }) {
  if (!recipe) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'start'}}>
          <div>
            <h2 style={{marginTop:0}}>{recipe.title}</h2>
            <div style={{color:'#6b7280'}}>{new Date(recipe.createdAt).toLocaleString()}</div>
          </div>
          <div>
            <button className="btn" onClick={onClose}>Cerrar</button>
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'1fr 360px',gap:16,marginTop:12}}>
          <div>
            <div style={{width:'100%',height:320,overflow:'hidden',borderRadius:8}}>
              <img src={recipe.image || 'https://dummyimage.com/1200x800/eee/999.png&text=No+image'} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
            </div>
            <div style={{marginTop:12}}>
              <h3>Descripción</h3>
              <p style={{color:'#374151'}}>{recipe.description || '—'}</p>
            </div>

            <div style={{marginTop:12}}>
              <h3>Pasos</h3>
              <ol style={{paddingLeft:18}}>
                {recipe.steps.map(s => <li key={s.id} style={{marginBottom:8}}>{s.text}</li>)}
              </ol>
            </div>
            {recipe.notes && (
              <div style={{marginTop:12}}>
                <h3>Comentarios</h3>
                <p>{recipe.notes}</p>
              </div>
            )}
          </div>

          <aside>
            <h3>Ingredientes</h3>
            <ul style={{paddingLeft:0,listStyle:'none'}}>
              {recipe.ingredients.map(i => (
                <li key={i.id} style={{display:'flex',justifyContent:'space-between',padding:'8px 12px',borderRadius:8,background:'#fbfbfb',marginBottom:8}}>
                  <span>{i.name}</span>
                  <small style={{color:'#6b7280'}}>{i.amount}</small>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}

export { RecipeModal };
