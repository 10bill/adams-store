import OrderStatus from "@/components/admin/OrderStatus";
import { requireAdmin } from "@/lib/auth";
import { listOrders } from "@/lib/queries";
import { fcfa, whatsappLink } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Commandes" };

const dateFr = (d) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Ouagadougou" }).format(new Date(d));

export default async function AdminOrders() {
  await requireAdmin();
  const orders = await listOrders();

  return (
    <>
      <div className="head"><h1 className="page-title">Commandes</h1></div>

      {orders.length === 0 ? (
        <p className="lead">Aucune commande pour le moment.</p>
      ) : (
        <div className="table-wrap">
          <table className="admin">
            <thead>
              <tr><th>Commande</th><th>Client</th><th>Produits</th><th>Total</th><th>Statut</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td><b>{o.number}</b><br /><span className="note">{dateFr(o.createdAt)}</span></td>
                  <td>
                    <b>{o.customer?.name}</b><br />
                    <a className="link-more" target="_blank" rel="noopener noreferrer"
                       href={whatsappLink(o.customer?.phone, `Bonjour ${o.customer?.name}, c'est Adams Store au sujet de votre commande ${o.number}.`)}>
                      {o.customer?.phone}
                    </a><br />
                    <span className="note">{o.customer?.city}{o.customer?.area ? `, ${o.customer.area}` : ""}</span>
                    <br /><span className="note">{o.payment}</span>
                    {o.customer?.note && <><br /><span className="note">« {o.customer.note} »</span></>}
                  </td>
                  <td>
                    <ul className="order-items">
                      {o.items.map((i, k) => (
                        <li key={k}>{i.qty} × {i.name}<br /><small>{i.detail}</small></li>
                      ))}
                    </ul>
                  </td>
                  <td><b>{fcfa(o.total)}</b></td>
                  <td><OrderStatus id={o._id} initial={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
