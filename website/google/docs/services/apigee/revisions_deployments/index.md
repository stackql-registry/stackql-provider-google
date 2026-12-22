--- 
title: revisions_deployments
hide_title: false
hide_table_of_contents: false
keywords:
  - revisions_deployments
  - apigee
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the revisions_deployments resource in the google apigee service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>revisions_deployments</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="revisions_deployments" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.apigee.revisions_deployments" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="organizations_environments_apis_revisions_get_deployments"
    values={[
        { label: 'organizations_environments_apis_revisions_get_deployments', value: 'organizations_environments_apis_revisions_get_deployments' },
        { label: 'organizations_environments_sharedflows_revisions_get_deployments', value: 'organizations_environments_sharedflows_revisions_get_deployments' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_get_deployments">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="apiProxy" /></td>
    <td><code>string</code></td>
    <td>API proxy.</td>
</tr>
<tr>
    <td><CopyableCode code="deployStartTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>Environment.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.</td>
</tr>
<tr>
    <td><CopyableCode code="instances" /></td>
    <td><code>array</code></td>
    <td>Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.</td>
</tr>
<tr>
    <td><CopyableCode code="pods" /></td>
    <td><code>array</code></td>
    <td>Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.</td>
</tr>
<tr>
    <td><CopyableCode code="proxyDeploymentType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the deployment (standard or extensible) Deployed proxy revision will be marked as extensible in following 2 cases. 1. The deployed proxy revision uses extensible policies. 2. If a environment supports flowhooks and flow hook is configured. (PROXY_DEPLOYMENT_TYPE_UNSPECIFIED, STANDARD, EXTENSIBLE)</td>
</tr>
<tr>
    <td><CopyableCode code="revision" /></td>
    <td><code>string</code></td>
    <td>API proxy revision.</td>
</tr>
<tr>
    <td><CopyableCode code="routeConflicts" /></td>
    <td><code>array</code></td>
    <td>Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/&#123;email&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Current state of the deployment. **Note**: This field is displayed only when viewing deployment status. (RUNTIME_STATE_UNSPECIFIED, READY, PROGRESSING, ERROR)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="organizations_environments_sharedflows_revisions_get_deployments">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="apiProxy" /></td>
    <td><code>string</code></td>
    <td>API proxy.</td>
</tr>
<tr>
    <td><CopyableCode code="deployStartTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Time the API proxy was marked `deployed` in the control plane in millisconds since epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="environment" /></td>
    <td><code>string</code></td>
    <td>Environment.</td>
</tr>
<tr>
    <td><CopyableCode code="errors" /></td>
    <td><code>array</code></td>
    <td>Errors reported for this deployment. Populated only when state == ERROR. **Note**: This field is displayed only when viewing deployment status.</td>
</tr>
<tr>
    <td><CopyableCode code="instances" /></td>
    <td><code>array</code></td>
    <td>Status reported by each runtime instance. **Note**: This field is displayed only when viewing deployment status.</td>
</tr>
<tr>
    <td><CopyableCode code="pods" /></td>
    <td><code>array</code></td>
    <td>Status reported by runtime pods. **Note**: **This field is deprecated**. Runtime versions 1.3 and above report instance level status rather than pod status.</td>
</tr>
<tr>
    <td><CopyableCode code="proxyDeploymentType" /></td>
    <td><code>string</code></td>
    <td>Output only. The type of the deployment (standard or extensible) Deployed proxy revision will be marked as extensible in following 2 cases. 1. The deployed proxy revision uses extensible policies. 2. If a environment supports flowhooks and flow hook is configured. (PROXY_DEPLOYMENT_TYPE_UNSPECIFIED, STANDARD, EXTENSIBLE)</td>
</tr>
<tr>
    <td><CopyableCode code="revision" /></td>
    <td><code>string</code></td>
    <td>API proxy revision.</td>
</tr>
<tr>
    <td><CopyableCode code="routeConflicts" /></td>
    <td><code>array</code></td>
    <td>Conflicts in the desired state routing configuration. The presence of conflicts does not cause the state to be `ERROR`, but it will mean that some of the deployment's base paths are not routed to its environment. If the conflicts change, the state will transition to `PROGRESSING` until the latest configuration is rolled out to all instances. **Note**: This field is displayed only when viewing deployment status.</td>
</tr>
<tr>
    <td><CopyableCode code="serviceAccount" /></td>
    <td><code>string</code></td>
    <td>The full resource name of Cloud IAM Service Account that this deployment is using, eg, `projects/-/serviceAccounts/&#123;email&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Current state of the deployment. **Note**: This field is displayed only when viewing deployment status. (RUNTIME_STATE_UNSPECIFIED, READY, PROGRESSING, ERROR)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#organizations_environments_apis_revisions_get_deployments"><CopyableCode code="organizations_environments_apis_revisions_get_deployments" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-apis_id"><code>apis_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td></td>
    <td>Gets the deployment of an API proxy revision and actual state reported by runtime pods.</td>
</tr>
<tr>
    <td><a href="#organizations_environments_sharedflows_revisions_get_deployments"><CopyableCode code="organizations_environments_sharedflows_revisions_get_deployments" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-organizations_id"><code>organizations_id</code></a>, <a href="#parameter-environments_id"><code>environments_id</code></a>, <a href="#parameter-sharedflows_id"><code>sharedflows_id</code></a>, <a href="#parameter-revisions_id"><code>revisions_id</code></a></td>
    <td></td>
    <td>Gets the deployment of a shared flow revision and actual state reported by runtime pods.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-apis_id">
    <td><CopyableCode code="apis_id" /></td>
    <td><code>string</code></td>
    <td> (wire: apisId)</td>
</tr>
<tr id="parameter-environments_id">
    <td><CopyableCode code="environments_id" /></td>
    <td><code>string</code></td>
    <td> (wire: environmentsId)</td>
</tr>
<tr id="parameter-organizations_id">
    <td><CopyableCode code="organizations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: organizationsId)</td>
</tr>
<tr id="parameter-revisions_id">
    <td><CopyableCode code="revisions_id" /></td>
    <td><code>string</code></td>
    <td> (wire: revisionsId)</td>
</tr>
<tr id="parameter-sharedflows_id">
    <td><CopyableCode code="sharedflows_id" /></td>
    <td><code>string</code></td>
    <td> (wire: sharedflowsId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="organizations_environments_apis_revisions_get_deployments"
    values={[
        { label: 'organizations_environments_apis_revisions_get_deployments', value: 'organizations_environments_apis_revisions_get_deployments' },
        { label: 'organizations_environments_sharedflows_revisions_get_deployments', value: 'organizations_environments_sharedflows_revisions_get_deployments' }
    ]}
>
<TabItem value="organizations_environments_apis_revisions_get_deployments">

Gets the deployment of an API proxy revision and actual state reported by runtime pods.

```sql
SELECT
apiProxy,
deployStartTime,
environment,
errors,
instances,
pods,
proxyDeploymentType,
revision,
routeConflicts,
serviceAccount,
state
FROM google.apigee.revisions_deployments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND apis_id = '{{ apis_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
;
```
</TabItem>
<TabItem value="organizations_environments_sharedflows_revisions_get_deployments">

Gets the deployment of a shared flow revision and actual state reported by runtime pods.

```sql
SELECT
apiProxy,
deployStartTime,
environment,
errors,
instances,
pods,
proxyDeploymentType,
revision,
routeConflicts,
serviceAccount,
state
FROM google.apigee.revisions_deployments
WHERE organizations_id = '{{ organizations_id }}' -- required
AND environments_id = '{{ environments_id }}' -- required
AND sharedflows_id = '{{ sharedflows_id }}' -- required
AND revisions_id = '{{ revisions_id }}' -- required
;
```
</TabItem>
</Tabs>
