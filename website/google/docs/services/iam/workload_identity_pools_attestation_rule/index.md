--- 
title: workload_identity_pools_attestation_rule
hide_title: false
hide_table_of_contents: false
keywords:
  - workload_identity_pools_attestation_rule
  - iam
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workload_identity_pools_attestation_rule resource in the google iam service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workload_identity_pools_attestation_rule</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workload_identity_pools_attestation_rule" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.iam.workload_identity_pools_attestation_rule" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#add_attestation_rule"><CopyableCode code="add_attestation_rule" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workload_identity_pools_id"><code>workload_identity_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Add an AttestationRule on a WorkloadIdentityPoolManagedIdentity. The total attestation rules after addition must not exceed 50.</td>
</tr>
<tr>
    <td><a href="#remove_attestation_rule"><CopyableCode code="remove_attestation_rule" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-workload_identity_pools_id"><code>workload_identity_pools_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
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
</tbody>
</table>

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
INSERT INTO google.iam.workload_identity_pools_attestation_rule (
data__attestationRule,
locations_id,
workload_identity_pools_id,
projectsId
)
SELECT 
'{{ attestationRule }}',
'{{ locations_id }}',
'{{ workload_identity_pools_id }}',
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
- name: workload_identity_pools_attestation_rule
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the workload_identity_pools_attestation_rule resource.
    - name: workload_identity_pools_id
      value: "{{ workload_identity_pools_id }}"
      description: Required parameter for the workload_identity_pools_attestation_rule resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the workload_identity_pools_attestation_rule resource.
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
DELETE FROM google.iam.workload_identity_pools_attestation_rule
WHERE locations_id = '{{ locations_id }}' --required
AND workload_identity_pools_id = '{{ workload_identity_pools_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>
