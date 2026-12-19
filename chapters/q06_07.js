/* Physicstos · Chapters 6–7: numerical problems, and short questions turned into option-based practice questions. Original. g = 9.80 m/s². */
(()=>{const R=String.raw,B=window.PT_CH;const N=(n,i,arr)=>{const t=B[n].topics[i-1];t.num=(t.num||[]).concat(arr)};
const S=(q,a,s)=>({q,a,s,lvl:'S'}),L=(q,a,s)=>({q,a,s,lvl:'L'});
const M=(n,i,list)=>{const t=B[n].topics[i-1],sh=t.short||[];t.mcq=(t.mcq||[]).concat(list.map(([j,o,a])=>({q:sh[j].q,o,a,s:sh[j].a})));const used=new Set(list.map(x=>x[0]));t.short=sh.filter((_,j)=>!used.has(j));if(!t.short.length)delete t.short};

M(6,1,[[0,["Yes, a lot","No: the force is always at 90° to the motion","Only half an orbit's worth","Yes, negative work"],1],[1,["When the force is large","When the force has a component opposite to the displacement","When the object is at rest","Never"],1]]);
M(6,2,[[0,["Yes, when moving left","No: m > 0 and v² ≥ 0","Yes, when slowing down","Only for light objects"],1],[1,["It must be zero","Its final speed equals its starting speed","It must be speeding up","Nothing can be said"],1]]);
M(6,3,[[0,["Multiply the largest force by the distance","Find the area under the F–x graph (integrate F dx)","Use W = Fd with the starting force","It cannot be found"],1],[1,["The spring is soft","The spring is stiff: large force for a small stretch","The spring is long","The spring stores no energy"],1]]);
M(6,4,[[0,["Power","Energy","Force","Speed"],1],[1,["The engine gets heavier","P = Fv: same force at higher speed means more work per second","Air gets thinner","Kinetic energy is negative"],1]]);
M(7,1,[[0,["Yes, it changes the answer","No, only differences in U matter","Only on the Moon","It must be at sea level"],1],[1,["The heavier one","The lighter one","They land with the same speed","Depends on their size only"],2]]);
M(7,2,[[0,["Stretched 2 cm","Compressed 2 cm","They are equal (U depends on x²)","Neither stores energy"],2],[1,["All kinetic","Mostly elastic PE in the stretched cord","All gravitational PE","It has disappeared"],1]]);
M(7,3,[[0,["It is large","Its work between two points does not depend on the path","It acts at a distance","It is always attractive"],1],[1,["No, energy is destroyed","Yes: the lost mechanical energy becomes thermal energy","Only in a vacuum","Only for springs"],1]]);
M(7,4,[[0,["Where U is largest","Where U is zero","Where the graph is flat (slope zero)","Where the graph is steepest"],2],[1,["Toward higher U","Toward lower U, opposite to the slope","Always to the right","Along the slope"],1]]);
M(7,5,[[0,["The particle moves fastest","U = E, so K = 0 and it reverses","U = 0","The particle escapes"],1],[1,["Stable at a maximum, unstable at a minimum","Stable at a minimum (valley), unstable at a maximum (hill)","Both are at zero U","They look the same"],1]]);

N(6,1,[
S("You push a crate 4.0 m across a floor with a horizontal 50 N force. How much work do you do?","200 J",[R`\(W = Fs = 50\times4.0 = 200\) J.`]),
S("A rope pulls a sled 10 m with 30 N at 60° above the horizontal. Find the work done by the rope.","150 J",[R`\(W = Fs\cos\phi = 30\times10\times\cos60^\circ = 150\) J.`]),
S("Friction of 20 N acts on a box sliding 5.0 m. How much work does friction do?","−100 J",[R`Friction is opposite to the motion: \(\phi = 180^\circ\).`,R`\(W = 20\times5.0\times(-1) = -100\) J.`]),
S("You lift a 10 kg box 2.0 m at constant speed. Find the work done by you and by gravity.","+196 J by you; −196 J by gravity",[R`Constant speed: your force = mg = 98 N upward.`,R`You: \(98\times2.0 = 196\) J. Gravity: \(-196\) J. Net work 0, so no change in speed.`]),
L("A 15 kg sled is pulled 12 m across snow by a rope at 25° above horizontal with 60 N. The friction coefficient is 0.15. Find the work done by each force and the net work.","Rope 652 J; friction −219 J; gravity and normal 0; net 434 J",[R`Rope: \(60\cos25^\circ\times12 = 652\) J.`,R`Normal force: \(N = 147 - 60\sin25^\circ = 147 - 25.4 = 121.6\) N.`,R`Friction: \(f = 0.15\times121.6 = 18.2\) N → \(W_f = -18.2\times12 = -219\) J.`,R`Gravity and normal force are perpendicular to the motion: 0.`,R`Net work: \(652 - 219 = 434\) J.`]),
L("A 2.0 kg block slides 3.0 m down a frictionless 30° slope. Find the work done by gravity and by the normal force, and the net work.","29.4 J; 0; 29.4 J",[R`Gravity's component along the slope: \(mg\sin30^\circ = 9.8\) N.`,R`\(W_g = 9.8\times3.0 = 29.4\) J (equal to \(mgh\) with \(h = 1.5\) m).`,R`Normal force is perpendicular: 0. Net: 29.4 J.`])]);
N(6,2,[
S("Find the kinetic energy of a 1000 kg car at 20 m/s.","200 kJ",[R`\(K = \tfrac12(1000)(20)^2 = 2.0\times10^5\) J.`]),
S("A car's speed doubles. By what factor does its kinetic energy change?","4",[R`\(K \propto v^2\): \(2^2 = 4\).`]),
S("A net work of 500 J is done on a 10 kg cart starting from rest. Find its final speed.","10 m/s",[R`\(500 = \tfrac12(10)v^2\) → \(v^2 = 100\), \(v = 10\) m/s.`]),
S("Find the kinetic energy of a 60 g tennis ball served at 50 m/s.","75 J",[R`\(K = \tfrac12(0.060)(50)^2 = 75\) J.`]),
L("A 4.0 kg box starts from rest and is pushed 6.0 m by a 20 N force against 8.0 N of friction. Find its final speed using the work–energy theorem.","6.0 m/s",[R`Net force: \(20 - 8.0 = 12\) N.`,R`Net work: \(12\times6.0 = 72\) J.`,R`\(72 = \tfrac12(4.0)v^2\) → \(v^2 = 36\), \(v = 6.0\) m/s.`]),
L("A 10 g bullet at 400 m/s stops after going 10 cm into a block of wood. Find its kinetic energy and the average stopping force.","800 J; 8000 N",[R`\(K = \tfrac12(0.010)(400)^2 = 800\) J.`,R`All of it is removed by the wood: \(F\times0.10 = 800\).`,R`\(F = 8000\) N.`]),
L("A 1400 kg car moving at 25 m/s brakes with a constant 7000 N force. Use energy to find the stopping distance.","62.5 m",[R`\(K = \tfrac12(1400)(25)^2 = 437\,500\) J.`,R`\(W = -Fd = -K\) → \(d = 437\,500/7000 = 62.5\) m.`])]);
N(6,3,[
S("A spring (k = 200 N/m) is stretched 0.10 m from its natural length. How much work is done?","1.0 J",[R`\(W = \tfrac12kx^2 = \tfrac12(200)(0.010) = 1.0\) J.`]),
S("The same spring is stretched further from 0.10 m to 0.30 m. How much extra work is needed?","8.0 J",[R`\(W = \tfrac12k(x_2^2 - x_1^2) = 100(0.09 - 0.01) = 8.0\) J.`]),
S("A force is 10 N for the first 2.0 m, then 5.0 N for the next 3.0 m. Find the total work.","35 J",[R`Area of two rectangles: \(10(2.0) + 5.0(3.0) = 35\) J.`]),
L(R`A force \(F = 3x^2\) N acts along x. Find the work it does from x = 0 to x = 2.0 m.`,"8.0 J",[R`\(W = \int_0^2 3x^2\,dx = [x^3]_0^2 = 8.0\) J.`]),
L(R`A force \(F = 5 + 2x\) N acts from x = 1.0 m to x = 4.0 m. Find the work.`,"30 J",[R`\(W = \int_1^4(5 + 2x)dx = [5x + x^2]_1^4\).`,R`\(= (20 + 16) - (5 + 1) = 30\) J.`]),
L("A toy spring gun (k = 400 N/m) is compressed 5.0 cm and fires a 20 g ball horizontally. Find the ball's launch speed.","7.1 m/s",[R`Stored energy: \(\tfrac12(400)(0.050)^2 = 0.50\) J.`,R`All becomes kinetic: \(0.50 = \tfrac12(0.020)v^2\).`,R`\(v = \sqrt{50} = 7.1\) m/s.`])]);
N(6,4,[
S("A motor lifts a 50 kg load 10 m in 20 s at steady speed. Find its power.","245 W",[R`Work \(= mgh = 50\times9.8\times10 = 4900\) J.`,R`\(P = 4900/20 = 245\) W.`]),
S("A car moves at a steady 30 m/s against 600 N of drag. What power must the engine deliver?","18 kW",[R`\(P = Fv = 600\times30 = 18\,000\) W.`]),
S("How much energy does a 100 W lamp use in 10 hours, in kWh and J?",R`1.0 kWh = \(3.6\times10^6\) J`,[R`\(0.100\ \text{kW}\times10\ \text{h} = 1.0\) kWh.`,R`\(\times3.6\times10^6 = 3.6\times10^6\) J.`]),
S("A 70 kg student runs up 3.0 m of stairs in 4.0 s. Find her power.","515 W",[R`\(mgh = 70\times9.8\times3.0 = 2058\) J.`,R`\(P = 2058/4.0 = 515\) W (about 0.7 horsepower).`]),
L("A 1000 kg lift rises at a steady 2.0 m/s against 4000 N of friction. What power does the motor supply?","27.6 kW",[R`Steady speed: motor force = weight + friction = \(9800 + 4000 = 13\,800\) N.`,R`\(P = Fv = 13\,800\times2.0 = 27\,600\) W.`]),
L("A 1200 kg car accelerates uniformly from rest to 20 m/s in 8.0 s (ignore friction). Find the average power and the power at the end.","30 kW average; 60 kW at the end",[R`\(\Delta K = \tfrac12(1200)(400) = 240\) kJ → average \(P = 240\,000/8.0 = 30\) kW.`,R`Force: \(F = ma = 1200\times2.5 = 3000\) N.`,R`At the end: \(P = Fv = 3000\times20 = 60\) kW. Power grows with speed.`]),
L(R`A cyclist's 250 W output goes into air drag \(F = 0.30v^2\) (N). Find her top speed.`,"9.4 m/s (34 km/h)",[R`At top speed all power fights drag: \(P = Fv = 0.30v^3\).`,R`\(v^3 = 250/0.30 = 833\).`,R`\(v = 9.4\) m/s.`])]);

N(7,1,[
S("How much gravitational PE does a 5.0 kg box gain when lifted 3.0 m?","147 J",[R`\(\Delta U = mgh = 5.0\times9.8\times3.0 = 147\) J.`]),
S("A ball is dropped from 20 m. Find its speed just before landing (no air).","19.8 m/s",[R`\(mgh = \tfrac12mv^2\) → \(v = \sqrt{2gh} = \sqrt{392} = 19.8\) m/s.`]),
S("A ball is thrown straight up at 12 m/s. How high does it rise?","7.3 m",[R`\(\tfrac12v^2 = gh\) → \(h = 144/19.6 = 7.3\) m.`]),
L("A roller-coaster car starts from rest at the top of a 40 m hill (no friction). Find its speed at a point 15 m above the ground and at the bottom.","22.1 m/s; 28.0 m/s",[R`Drop to 15 m is 25 m: \(v = \sqrt{2(9.8)(25)} = 22.1\) m/s.`,R`Drop of 40 m: \(v = \sqrt{2(9.8)(40)} = 28.0\) m/s.`,R`Mass cancels: every car gets the same speeds.`]),
L("A pendulum 1.5 m long is released from 40° to the vertical. Find the speed at the bottom.","2.6 m/s",[R`Height drop: \(h = L(1 - \cos40^\circ) = 1.5(0.234) = 0.351\) m.`,R`\(v = \sqrt{2gh} = \sqrt{2(9.8)(0.351)} = 2.6\) m/s.`]),
L("A ball is thrown at 10 m/s from a 15 m high roof, at any angle. How fast does it hit the ground?","19.9 m/s, whatever the angle",[R`Energy: \(\tfrac12v^2 = \tfrac12v_0^2 + gh\).`,R`\(v^2 = 100 + 2(9.8)(15) = 394\).`,R`\(v = 19.9\) m/s. The direction of the throw changes the path, not the landing speed.`])]);
N(7,2,[
S("A spring with k = 500 N/m is compressed 4.0 cm. How much energy does it store?","0.40 J",[R`\(U = \tfrac12(500)(0.040)^2 = 0.40\) J.`]),
S("A spring stores 2.0 J when stretched 0.10 m. Find k.","400 N/m",[R`\(2.0 = \tfrac12k(0.010)\) → \(k = 400\) N/m.`]),
L("A 0.50 kg block slides at 3.0 m/s on a frictionless floor into a spring (k = 200 N/m). Find the greatest compression.","0.15 m",[R`All kinetic energy becomes elastic: \(\tfrac12mv^2 = \tfrac12kx^2\).`,R`\(x = v\sqrt{m/k} = 3.0\sqrt{0.0025} = 0.15\) m.`]),
L("A 70 kg bungee jumper uses a 15 m cord with k = 200 N/m. How far below the platform is the lowest point?","29.1 m",[R`At the lowest point K = 0. Gravity's PE lost = elastic PE gained: \(mg(15 + x) = \tfrac12kx^2\).`,R`\(686(15 + x) = 100x^2\) → \(100x^2 - 686x - 10\,290 = 0\).`,R`\(x = \dfrac{686 + \sqrt{686^2 + 4(100)(10\,290)}}{200} = \dfrac{686 + 2142}{200} = 14.1\) m.`,R`Lowest point: \(15 + 14.1 = 29.1\) m below the platform.`]),
L("A 2.0 kg block is dropped from 0.50 m above a vertical spring (k = 800 N/m). How far does the spring compress?","0.18 m",[R`\(mg(0.50 + x) = \tfrac12kx^2\) → \(19.6(0.50 + x) = 400x^2\).`,R`\(400x^2 - 19.6x - 9.8 = 0\).`,R`\(x = \dfrac{19.6 + \sqrt{19.6^2 + 4(400)(9.8)}}{800} = \dfrac{19.6 + 126.7}{800} = 0.18\) m.`])]);
N(7,3,[
S("A box slides 5.0 m against 20 N of friction. How much thermal energy is produced?","100 J",[R`\(Q = fd = 20\times5.0 = 100\) J.`]),
S("A 0.50 kg ball dropped from 10 m hits the ground at 12 m/s. How much energy went to air resistance?","13 J",[R`Start: \(mgh = 49\) J. End: \(\tfrac12(0.50)(144) = 36\) J.`,R`Lost: 13 J.`]),
L("A 2.0 kg block slides from rest down a 3.0 m long, 30° ramp with μₖ = 0.20. Find its speed at the bottom.","4.4 m/s",[R`Height: \(3.0\sin30^\circ = 1.5\) m → \(mgh = 29.4\) J.`,R`Friction: \(\mu_kmg\cos30^\circ\times3.0 = 0.20(16.97)(3.0) = 10.2\) J.`,R`\(K = 29.4 - 10.2 = 19.2\) J → \(v = \sqrt{2(19.2)/2.0} = 4.4\) m/s.`]),
L("A 60 kg skier starts from rest and descends 20 m in height, reaching 15 m/s. How much energy was turned into heat and sound?","5.0 kJ",[R`PE lost: \(60\times9.8\times20 = 11\,760\) J.`,R`KE gained: \(\tfrac12(60)(225) = 6750\) J.`,R`Difference: 5010 J went to friction and air.`])]);
N(7,4,[
S(R`\(U = 3x^2\) J. Find the force at x = 2.0 m.`,"−12 N",[R`\(F = -dU/dx = -6x = -12\) N (pointing back toward x = 0).`]),
S(R`\(U = -5/x\) J. Find the force at x = 1.0 m.`,"−5.0 N (attractive, toward x = 0)",[R`\(dU/dx = 5/x^2\), so \(F = -5/x^2 = -5.0\) N.`]),
L(R`\(U(x) = x^3 - 3x\) (J). Find the equilibrium points and say whether each is stable.`,"x = +1 m stable; x = −1 m unstable",[R`\(F = -dU/dx = 3 - 3x^2 = 0\) at \(x = \pm1\) m.`,R`\(d^2U/dx^2 = 6x\).`,R`At +1: positive → valley → stable. At −1: negative → hill → unstable.`])]);
N(7,5,[
S(R`A particle has \(E = 5.0\) J and \(U = 2x^2\) J. Find its turning points.`,"x = ±1.58 m",[R`Turning points where \(U = E\): \(2x^2 = 5.0\).`,R`\(x = \pm\sqrt{2.5} = \pm1.58\) m.`]),
L(R`A 1.0 kg particle with \(E = 8.0\) J moves in \(U = 2x^2\) J. Find the turning points, the greatest speed and the speed at x = 1.0 m.`,"±2.0 m; 4.0 m/s; 3.5 m/s",[R`Turning points: \(2x^2 = 8\) → \(x = \pm2.0\) m.`,R`Fastest at the bottom (U = 0): \(K = 8\) J → \(v = 4.0\) m/s.`,R`At x = 1: \(U = 2\) J, \(K = 6\) J → \(v = \sqrt{12} = 3.5\) m/s.`])]);
})();
