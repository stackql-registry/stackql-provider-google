--- 
title: managed_identities_attestation_rules
hide_title: false
hide_table_of_contents: false
keywords:
  - managed_identities_attestation_rules
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the managed_identities_attestation_rules resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>managed_identities_attestation_rules</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="managed_identities_attestation_rules" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.managed_identities_attestation_rules" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list_attestation_rules"
    values={[
        { label: 'list_attestation_rules', value: 'list_attestation_rules' }
    ]}
>
<TabItem value="list_attestation_rules">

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
    <td><CopyableCode code="googleCloudResource" /></td>
    <td><code>string</code></td>
    <td>Optional. A single workload operating on Google Cloud. For example: `//compute.googleapis.com/projects/123/uid/zones/us-central1-a/instances/12345`.</td>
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
    <td><a href="#list_attestation_rules"><CopyableCode code="list_attestation_rules" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workload_identity_pools_id"><code>workload_identity_pools_id</code></a>, <a href="#parameter-namespaces_id"><code>namespaces_id</code></a>, <a href="#parameter-managed_identities_id"><code>managed_identities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>List all AttestationRule on a WorkloadIdentityPoolManagedIdentity.</td>
</tr>
<tr>
    <td><a href="#add_attestation_rule"><CopyableCode code="add_attestation_rule" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workload_identity_pools_id"><code>workload_identity_pools_id</code></a>, <a href="#parameter-namespaces_id"><code>namespaces_id</code></a>, <a href="#parameter-managed_identities_id"><code>managed_identities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Add an AttestationRule on a WorkloadIdentityPoolManagedIdentity. The total attestation rules after addition must not exceed 50.</td>
</tr>
<tr>
    <td><a href="#remove_attestation_rule"><CopyableCode code="remove_attestation_rule" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workload_identity_pools_id"><code>workload_identity_pools_id</code></a>, <a href="#parameter-namespaces_id"><code>namespaces_id</code></a>, <a href="#parameter-managed_identities_id"><code>managed_identities_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Remove an AttestationRule on a WorkloadIdentityPoolManagedIdentity.</td>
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
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-managed_identities_id">
    <td><CopyableCode code="managed_identities_id" /></td>
    <td><code>string</code></td>
    <td> (wire: managedIdentitiesId)</td>
</tr>
<tr id="parameter-namespaces_id">
    <td><CopyableCode code="namespaces_id" /></td>
    <td><code>string</code></td>
    <td> (wire: namespacesId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-workload_identity_pools_id">
    <td><CopyableCode code="workload_identity_pools_id" /></td>
    <td><code>string</code></td>
    <td> (wire: workloadIdentityPoolsId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list_attestation_rules"
    values={[
        { label: 'list_attestation_rules', value: 'list_attestation_rules' }
    ]}
>
<TabItem value="list_attestation_rules">

List all AttestationRule on a WorkloadIdentityPoolManagedIdentity.

```sql
SELECT
googleCloudResource
FROM google.iam.managed_identities_attestation_rules
WHERE locations_id = '{{ locations_id }}' -- required
AND workload_identity_pools_id = '{{ workload_identity_pools_id }}' -- required
AND namespaces_id = '{{ namespaces_id }}' -- required
AND managed_identities_id = '{{ managed_identities_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="add_attestation_rule"
    values={[
        { label: 'add_attestation_rule', value: 'add_attestation_rule' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="add_attestation_rule">

Add an AttestationRule on a WorkloadIdentityPoolManagedIdentity. The total attestation rules after addition must not exceed 50.

```sql
INSERT INTO google.iam.managed_identities_attestation_rules (
data__attestationRule,
locations_id,
workload_identity_pools_id,
namespaces_id,
managed_identities_id,
projectsId
)
SELECT 
'{{ attestationRule }}',
'{{ locations_id }}',
'{{ workload_identity_pools_id }}',
'{{ namespaces_id }}',
'{{ managed_identities_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: managed_identities_attestation_rules
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the managed_identities_attestation_rules resource.
    - name: workload_identity_pools_id
      value: "{{ workload_identity_pools_id }}"
      description: Required parameter for the managed_identities_attestation_rules resource.
    - name: namespaces_id
      value: "{{ namespaces_id }}"
      description: Required parameter for the managed_identities_attestation_rules resource.
    - name: managed_identities_id
      value: "{{ managed_identities_id }}"
      description: Required parameter for the managed_identities_attestation_rules resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the managed_identities_attestation_rules resource.
    - name: attestationRule
      description: |
        Required. The attestation rule to be added.
      value:
        googleCloudResource: "{{ googleCloudResource }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="remove_attestation_rule"
    values={[
        { label: 'remove_attestation_rule', value: 'remove_attestation_rule' }
    ]}
>
<TabItem value="remove_attestation_rule">

Remove an AttestationRule on a WorkloadIdentityPoolManagedIdentity.

```sql
DELETE FROM google.iam.managed_identities_attestation_rules
WHERE locations_id = '{{ locations_id }}' --required
AND workload_identity_pools_id = '{{ workload_identity_pools_id }}' --required
AND namespaces_id = '{{ namespaces_id }}' --required
AND managed_identities_id = '{{ managed_identities_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
